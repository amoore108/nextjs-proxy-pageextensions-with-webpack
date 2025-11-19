import { NextResponse, NextRequest } from "next/server";

export default async function proxy(request: NextRequest) {
  let response = NextResponse.next();

  response.headers.set("my-custom-header", "hello");

  return response;
}
