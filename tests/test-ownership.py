import os, sys, tempfile
from pathlib import Path
from unittest.mock import patch
with tempfile.TemporaryDirectory() as d:
    os.environ['TOURGUIDE_DB_PATH'] = str(Path(d) / 'test.db')
    sys.path.insert(0, str(Path('projects/tourguide/backend').resolve()))
    import app as a
    a.app.config.update(TESTING=True)
    one = a.app.test_client(); two = a.app.test_client(); anon = a.app.test_client()
    assert anon.post('/api/trip/list',json={'user_id':1}).status_code == 401
    for client, name in [(one,'alice'),(two,'bob')]:
        assert client.post('/api/register',json={'name':name,'password':'test-password'}).status_code == 200
        assert client.post('/api/login',json={'name':name,'password':'test-password'}).status_code == 200
    aid = one.get('/api/me').json['userId']; bid = two.get('/api/me').json['userId']
    assert aid != bid
    create = one.post('/api/trip/save',json={'user_id':bid,'destination':'test','rawPlan':'example'})
    assert create.status_code == 200
    assert len(one.post('/api/trip/list',json={'user_id':bid}).json['trips']) == 1
    assert len(two.post('/api/trip/list',json={'user_id':aid}).json['trips']) == 0
    tid = one.post('/api/trip/list',json={}).json['trips'][0]['id']
    assert two.post('/api/trip/save-journal',json={'tripId':tid,'journalData':{'note':'x'}}).status_code == 404
    assert two.post('/api/trip/delete',json={'tripId':tid,'user_id':aid}).status_code == 404
    assert one.post('/api/trip/save-journal',json={'tripId':tid,'journalData':{'note':'ok'}}).status_code == 200
    assert one.post('/api/chat',json={'message':'hello'}).status_code == 428
    class UpstreamResponse:
        def raise_for_status(self): pass
        def json(self): return {'choices':[{'message':{'content':'{\"reply\":\"ok\"}'}}]}
    with patch.object(a.requests, 'post', return_value=UpstreamResponse()) as upstream:
        reply = one.post('/api/chat',json={'message':'hello'},headers={'X-DeepSeek-Key':'test-key'})
        assert reply.status_code == 200 and reply.json['reply'] == 'ok'
        assert upstream.call_args.kwargs['headers']['Authorization'] == 'Bearer test-key'
    with patch.object(a.time,'sleep',lambda x:None):
        assert one.post('/api/chat',json={'message':'hello'},headers={'X-AI-Mode':'demo'}).status_code == 200
    assert one.post('/api/logout',json={}).status_code == 200
    assert one.post('/api/trip/list',json={}).status_code == 401
print('Session login/logout, forged user ID, cross-user journal/delete, explicit demo: passed')
