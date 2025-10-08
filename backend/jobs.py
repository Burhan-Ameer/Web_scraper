import json
import re
import uuid
from models import db, Job, ActuaryJob
from sqlalchemy import desc, asc

def _parse_tags_field(tags_field):
    if not tags_field:
        return []
    if isinstance(tags_field, (list, tuple)):
        return list(tags_field)
    try:
        return json.loads(tags_field)
    except Exception:
        # fallback: split on commas or newlines
        if isinstance(tags_field, str):
            parts = [p.strip() for p in re.split(r'[\n,;]+', tags_field) if p.strip()]
            return parts
    return []


def _serialize_tags(tags):
    if tags is None:
        return None
    if isinstance(tags, str):
        return tags
    try:
        return json.dumps(tags)
    except Exception:
        return json.dumps(list(tags))


def get_jobs(job_type=None, location=None, sort=None, limit=None):
    """Return list of Job objects with optional filtering by job_type and location and simple sorting.
    sort: e.g. 'posting_date' or '-posting_date' for descending
    """
    query = Job.query
    if job_type:
        query = query.filter(Job.job_type.ilike(f"%{job_type}%"))
    if location:
        query = query.filter(Job.location.ilike(f"%{location}%"))
    # sorting
    if sort:
        direction = asc
        field = sort
        if sort.startswith('-'):
            direction = desc
            field = sort[1:]
        # only allow certain fields to avoid SQL injection
        allowed = {'id', 'posting_date', 'title', 'company', 'location'}
        if field in allowed and hasattr(Job, field):
            query = query.order_by(direction(getattr(Job, field)))
    else:
        query = query.order_by(desc(Job.id))
    if limit:
        query = query.limit(limit)
    return query.all()


def get_job_by_id(job_id):
    return Job.query.get(job_id)


def create_job(data: dict):
    # expected fields: title, company, location, link, posting_date, job_type, tags, job_id
    job = Job()
    # generate a unique job_id if not provided
    provided_jid = data.get('job_id')
    if provided_jid:
        jid = str(provided_jid)
    else:
        # create a uuid4-based job_id and ensure uniqueness
        jid = uuid.uuid4().hex
        while Job.query.filter_by(job_id=jid).first() is not None:
            jid = uuid.uuid4().hex
    job.job_id = jid

    for key in ('title', 'company', 'location', 'link', 'posting_date', 'job_type'):
        if key in data:
            setattr(job, key, data.get(key))
    # handle tags serialization
    if 'tags' in data:
        job.tags = _serialize_tags(data.get('tags'))
    try:
        db.session.add(job)
        db.session.commit()
        return job
    except Exception as e:
        db.session.rollback()
        raise


def update_job(job_id, data: dict):
    job = get_job_by_id(job_id)
    if not job:
        return None
    for key in ('title', 'company', 'location', 'link', 'posting_date', 'job_type'):
        if key in data:
            setattr(job, key, data.get(key))
    if 'tags' in data:
        job.tags = _serialize_tags(data.get('tags'))
    try:
        db.session.commit()
        return job
    except Exception:
        db.session.rollback()
        raise


def delete_job(job_id):
    job = get_job_by_id(job_id)
    if not job:
        return False
    try:
        db.session.delete(job)
        db.session.commit()
        return True
    except Exception:
        db.session.rollback()
        raise


def get_actuary_jobs():
    """
    Fetch all actuary jobs from the database.
    Returns a list of ActuaryJob objects.
    """
    try:
        return ActuaryJob.query.all()
    except Exception as e:
        print(f"Error fetching actuary jobs: {e}")
        return []


def insert_jobs(jobs_list):
    """
    Insert a list of jobs into the database.
    jobs_list: List of dictionaries with keys: title, company, location, link
    """
    try:
        for job_data in jobs_list:
            new_job = Job(
                title=job_data['title'],
                company=job_data['company'],
                location=job_data['location'],
                link=job_data['link']
            )
            db.session.add(new_job)
        db.session.commit()
    except Exception as e:
        db.session.rollback()
        print(f"Error inserting jobs: {e}")
        raise e


def insert_actuary_jobs(jobs_list):
    """
    Insert a list of actuary jobs into the database.
    jobs_list: List of dictionaries with keys: job_id, title, location, posting_date, job_type, tags, link
    """
    try:
        inserted_count = 0
        skipped_count = 0
        
        for job_data in jobs_list:
            # Check if job already exists
            existing_job = ActuaryJob.query.filter_by(job_id=job_data['job_id']).first()
            if existing_job:
                print(f"⚠️ Job {job_data['job_id']} already exists, skipping")
                skipped_count += 1
                continue
            
            new_job = ActuaryJob(
                job_id=job_data['job_id'],
                title=job_data['title'],
                location=job_data['location'],
                posting_date=job_data.get('posting_date', 'N/A'),
                job_type=job_data.get('job_type', 'N/A'),
                link=job_data['link']
            )
            
            # Set tags using the helper method
            new_job.set_tags(job_data.get('tags', []))
            
            db.session.add(new_job)
            inserted_count += 1
        
        db.session.commit()
        print(f"✅ Successfully inserted {inserted_count} new jobs, skipped {skipped_count} duplicates")
        return inserted_count
        
    except Exception as e:
        db.session.rollback()
        print(f"❌ Error inserting actuary jobs: {e}")
        raise e
