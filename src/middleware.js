import { NextResponse } from "next/server";

// dev/no-auth branch: authentication is disabled so the backoffice can be
// used without an EPFL account. Never deploy this branch.

export default async function middleware(req) {
  const isAllowed = process.env.ALLOW_EXTERNAL_ACCESS === "true";
  const ipHeader = req.headers.get('x-epfl-internal');
  if (ipHeader == "TRUE") {
    isAllowed = true;
  }
  if (!isAllowed) {
    return new NextResponse('Accès interdit depuis ce réseau', { status: 403 });
  }
  return NextResponse.next();
}


export const config = {
  // https://nextjs.org/docs/app/building-your-application/routing/middleware#matcher
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
  runtime: 'nodejs',
};