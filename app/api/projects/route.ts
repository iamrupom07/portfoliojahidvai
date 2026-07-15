import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { projects } from "@/db/schema";
import { projects as staticProjects } from "@/data/site";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  try {
    const db = await getDb();
    const dbProjects = await db.select().from(projects).orderBy(desc(projects.id));
    if (dbProjects.length === 0) {
      return NextResponse.json(
        staticProjects.map((p, idx) => ({
          id: -1 - idx,
          title: p.title,
          category: p.category,
          description: p.description,
          image: p.image,
          accent: p.accent,
        }))
      );
    }
    return NextResponse.json(dbProjects);
  } catch (error) {
    console.warn("API GET failed, returning static fallback:", error);
    return NextResponse.json(
      staticProjects.map((p, idx) => ({
        id: -1 - idx,
        title: p.title,
        category: p.category,
        description: p.description,
        image: p.image,
        accent: p.accent,
      }))
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, category, description, image, accent, password } = body;

    // Hardcoded credentials check
    if (password !== "sparkadmin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!title || !category || !description || !image) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const db = await getDb();
    const result = await db.insert(projects).values({
      title,
      category,
      description,
      image,
      accent: accent || "teal",
    }).returning();

    return NextResponse.json({ success: true, project: result[0] });
  } catch (error: any) {
    console.error("API POST error:", error);
    return NextResponse.json({ error: error.message || "Failed to save project" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const idStr = searchParams.get("id");
    const password = searchParams.get("password");

    if (password !== "sparkadmin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!idStr) {
      return NextResponse.json({ error: "Missing project ID" }, { status: 400 });
    }

    const id = parseInt(idStr, 10);
    const db = await getDb();
    await db.delete(projects).where(eq(projects.id, id));

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("API DELETE error:", error);
    return NextResponse.json({ error: error.message || "Failed to delete project" }, { status: 500 });
  }
}
