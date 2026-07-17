import { NextResponse } from "next/server";

export async function GET( request: Request, context: {params: Promise<{id: string}>} )  {
	const { id } = await context.params;
	return NextResponse.json(
		{ message: `Mencari data pengguna dengan ID: ${id}`, userId: id },
		{ status: 200 }
	); 
}