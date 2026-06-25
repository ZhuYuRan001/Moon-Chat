from app.core.request_context import RequestContext


def get_request_context() -> RequestContext:
    return RequestContext(request_id="req_placeholder")
