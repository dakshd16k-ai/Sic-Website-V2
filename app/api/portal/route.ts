import { NextResponse } from 'next/server';
import {
  readStore,
  submitProject,
  updateProject,
  reviewProject,
  toggleProjectLock,
  updateCampusEnterprise,
  submitGalleryMoment,
  reviewGalleryMoment,
  resetPortalStore,
} from '../../../lib/db/portalStore';
import { PortalActor } from '../../../lib/types/portal';

export async function GET() {
  const store = readStore();
  return NextResponse.json({
    status: 'online',
    deanSIC: 'Mr. Vishal Sanwatsar',
    version: store.version,
    projectCount: store.projects.length,
    galleryCount: store.galleryMoments.length,
    auditLogCount: store.auditLogs.length,
    data: store,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, actor, payload } = body as {
      action: string;
      actor: PortalActor;
      payload: any;
    };

    if (!actor || !actor.role) {
      return NextResponse.json({ error: 'Missing actor credentials' }, { status: 400 });
    }

    switch (action) {
      case 'SUBMIT_PROJECT': {
        const res = submitProject(payload, actor);
        return NextResponse.json(res, { status: res.success ? 200 : 400 });
      }
      case 'UPDATE_PROJECT': {
        const res = updateProject(payload.projectId, payload.data || payload, actor);
        return NextResponse.json(res, { status: res.success ? 200 : 400 });
      }
      case 'TOGGLE_LOCK':
      case 'TOGGLE_PROJECT_LOCK': {
        const res = toggleProjectLock(payload.projectId, actor);
        return NextResponse.json(res, { status: res.success ? 200 : 400 });
      }
      case 'REVIEW_PROJECT': {
        const res = reviewProject(
          payload.projectId,
          payload.reviewAction,
          actor,
          payload.notes,
          payload.remarks
        );
        return NextResponse.json(res, { status: res.success ? 200 : 400 });
      }
      case 'UPDATE_ENTERPRISE': {
        const res = updateCampusEnterprise(payload, actor);
        return NextResponse.json(res, { status: res.success ? 200 : 400 });
      }
      case 'SUBMIT_GALLERY': {
        const res = submitGalleryMoment(payload, actor);
        return NextResponse.json(res, { status: res.success ? 200 : 400 });
      }
      case 'REVIEW_GALLERY': {
        const res = reviewGalleryMoment(payload.momentId, payload.reviewAction, actor, payload.notes);
        return NextResponse.json(res, { status: res.success ? 200 : 400 });
      }
      case 'RESET_STORE': {
        resetPortalStore(actor.name || 'API Client');
        return NextResponse.json({ success: true, message: 'Portal store reset' });
      }
      default:
        return NextResponse.json({ error: `Unknown action "${action}"` }, { status: 400 });
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
