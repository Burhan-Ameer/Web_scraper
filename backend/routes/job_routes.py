from flask import Blueprint, jsonify, request
from jobs import (get_jobs, insert_jobs, get_actuary_jobs, insert_actuary_jobs, 
                  get_job_by_id, create_job, update_job, delete_job)
from scraper.actuary_scraper import scrape_actuary_jobs

job_routes = Blueprint('job_routes', __name__)



@job_routes.route('/actuary-jobs', methods=['GET'])
def get_all_actuary_jobs():
    """
    GET /actuary-jobs: Fetch all actuary jobs from the database.
    Returns a JSON list of actuary jobs.
    """
    try:
        jobs = get_actuary_jobs()
        jobs_data = [
            {
                'id': job.id,
                'job_id': job.job_id,
                'title': job.title,
                'location': job.location,
                'posting_date': job.posting_date,
                'job_type': job.job_type,
                'tags': job.get_tags(),
                'link': job.link
            }
            for job in jobs
        ]
        return jsonify(jobs_data), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@job_routes.route('/scrape-actuary', methods=['POST'])
def scrape_actuary():
    """
    POST /scrape-actuary: Run the actuarylist.com scraper, optional JSON body {"q":"search terms"} to filter results.
    """
    try:
        payload = request.get_json(silent=True) or {}
        q = payload.get('q') if isinstance(payload, dict) else request.args.get('q')
        scraped_data = scrape_actuary_jobs(search_query=q)
        inserted_count = insert_actuary_jobs(scraped_data)
        return jsonify({
            'status': 'success', 
            'data': scraped_data,
            'inserted_count': inserted_count,
            'total_scraped': len(scraped_data)
        }), 200
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500


@job_routes.route('/jobs', methods=['GET'])
def get_all_jobs():
    """
    GET /jobs: Fetch all jobs from the database.
    Supports query params: job_type, location, sort (e.g. -posting_date), limit
    """
    try:
        job_type = request.args.get('job_type')
        location = request.args.get('location')
        sort = request.args.get('sort')
        limit = request.args.get('limit', type=int)
        jobs = get_jobs(job_type=job_type, location=location, sort=sort, limit=limit)
        jobs_data = [
            {
                'id': job.id,
                'title': job.title,
                'company': job.company,
                'location': job.location,
                'link': job.link,
                'posting_date': job.posting_date,
                'job_type': job.job_type,
                'tags': job.get_tags() if hasattr(job, 'get_tags') else job.tags
            }
            for job in jobs
        ]
        return jsonify(jobs_data), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@job_routes.route('/jobs/<int:job_id>', methods=['GET'])
def get_job(job_id):
    try:
        job = get_job_by_id(job_id)
        if not job:
            return jsonify({'error': 'not found'}), 404
        data = {
            'id': job.id,
            'title': job.title,
            'company': job.company,
            'location': job.location,
            'link': job.link,
            'posting_date': job.posting_date,
            'job_type': job.job_type,
            'tags': job.get_tags() if hasattr(job, 'get_tags') else job.tags
        }
        return jsonify(data), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@job_routes.route('/jobs', methods=['POST'])
def create_new_job():
    try:
        payload = request.get_json(silent=True)
        if payload is None:
            return jsonify({"error": "Invalid or missing JSON. Set header 'Content-Type: application/json' and send a valid JSON body."}), 415

        job = create_job(payload)
        return jsonify({'status': 'created', 'id': job.id}), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@job_routes.route('/jobs/<int:job_id>', methods=['PUT'])
def update_existing_job(job_id):
    try:
        payload = request.get_json() or {}
        job = update_job(job_id, payload)
        if not job:
            return jsonify({'error': 'not found'}), 404
        return jsonify({'status': 'updated', 'id': job.id}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@job_routes.route('/jobs/<int:job_id>', methods=['DELETE'])
def delete_existing_job(job_id):
    try:
        ok = delete_job(job_id)
        if not ok:
            return jsonify({'error': 'not found'}), 404
        return jsonify({'status': 'deleted'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

