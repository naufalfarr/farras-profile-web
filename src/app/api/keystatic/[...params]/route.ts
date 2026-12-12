import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

export const dynamic = "force-dynamic";

let cachedHandler: ReturnType<typeof makeRouteHandler> | null = null;

function getHandler() {
  if (!cachedHandler) {
    cachedHandler = makeRouteHandler({ config });
  }
  return cachedHandler;
}

export async function GET(request: Request) {
  return getHandler().GET(request);
}

export async function POST(request: Request) {
  return getHandler().POST(request);
}
