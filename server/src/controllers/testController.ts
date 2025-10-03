import { Request, Response } from "express";

export const testListCourses = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { category } = req.query;

  console.log("testLlistCourses");
  try {
    const courses = [{ test1: "benz" }, { test2: "bmw" }, { test3: "tesla" }];

    res.json({ message: "Test Courses retrieved successfully", data: courses });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving test courses", error });
  }
};
