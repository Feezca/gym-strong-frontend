import { NextRequest, NextResponse } from "next/server"

// const BACKEND_URL = "http://localhost:8080"
export const BACKEND_URL = process.env.API_URL || 'http://localhost:8080'

export async function GET(
  req: NextRequest,
  { params }: { params: { path: string[] } }
) {
  return forward(req, params.path)
}

export async function POST(
  req: NextRequest,
  { params }: { params: { path: string[] } }
) {
  return forward(req, params.path)
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { path: string[] } }
) {
  return forward(req, params.path)
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { path: string[] } }
) {
  return forward(req, params.path)
}

async function forward(req: NextRequest, path: string[]) {
  const url = `${BACKEND_URL}/${path.join("/")}`

  const res = await fetch(url, {
    method: req.method,
    headers: req.headers,
    body: req.method !== "GET" ? await req.text() : undefined,
    credentials: "include",
  })

  // reenviar cookies set-cookie del backend
  const response = new NextResponse(res.body, {
    status: res.status,
    headers: res.headers,
  })

  return response
}
