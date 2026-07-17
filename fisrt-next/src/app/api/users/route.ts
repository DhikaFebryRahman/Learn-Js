import { PrismaClient } from "@prisma/client/extension";
import { NextResponse } from "next/server";
const prisma = new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL
});


export async function GET() {
  const users = [
    { id: 1, name: "Budi", role: "Admin" },
    { id: 2, name: "Siti", role: "User" },
  ];

  return NextResponse.json(
    { message: "Berhasil mengambil data", users },
    { status: 200 },
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if(!body.name || !body.role) {
      return NextResponse.json(
        { messsage: `Nama dan role wajib diisi`},
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: `Data penggguna berhasil di tambahkan` },
      { status: 201 }
    );

  } catch (error) {
    return NextResponse.json(
      { message: `Format request tidak valid`},
      { status: 400 }
    ); 
  }
}
