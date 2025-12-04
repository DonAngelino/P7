"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Assignment = {
  id: number;
  title: string;
  description: string;
  due: string;
  completed: boolean;
};

type AssignmentContextType = {
  assignments: Assignment[];
  addAssignment: (a: Omit<Assignment, "id" | "completed">) => void;
  toggleComplete: (id: number) => void;
  removeAssignment: (id: number) => void; // <-- add here
  pendingCount: number;
};

const AssignmentContext = createContext<AssignmentContextType | null>(null);

export function AssignmentProvider({ children }: { children: React.ReactNode }) {
  const [assignments, setAssignments] = useState<Assignment[]>([]);

  // Load assignments from localStorage on first render
  useEffect(() => {
    const saved = localStorage.getItem("assignments");
    if (saved) {
      setAssignments(JSON.parse(saved));
    } else {
      // initial data
      setAssignments([
        { id: 1, title: "Information Management", description: "Write a summary about data lifecycle and metadata.", due: "Due: March 14, 2025", completed: false },
        { id: 2, title: "Computer Programming", description: "Solve 10 loop-based problems using Java.", due: "Due: March 20, 2025", completed: false },
        { id: 3, title: "Human Computer Interaction", description: "Design the UI layout for a profile page.", due: "Due: March 18, 2025", completed: false },
        { id: 4, title: "Web Systems & Technologies", description: "Create a responsive landing page using HTML & CSS.", due: "Due: March 25, 2025", completed: false },
        { id: 5, title: "Discrete Mathematics", description: "Submit the set theory worksheet.", due: "Submitted", completed: true },
        { id: 6, title: "Networking", description: "Finish subnetting practice quiz.", due: "Submitted", completed: true },
      ]);
    }
  }, []);

  // Save assignments to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("assignments", JSON.stringify(assignments));
  }, [assignments]);

  const addAssignment = (a: Omit<Assignment, "id" | "completed">) => {
    setAssignments((prev) => [
      ...prev,
      { id: Date.now(), completed: false, ...a },
    ]);
  };

  const toggleComplete = (id: number) => {
    setAssignments((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  // Remove assignment function
  const removeAssignment = (id: number) => {
    setAssignments((prev) => prev.filter((a) => a.id !== id));
  };

  const pendingCount = assignments.filter((a) => !a.completed).length;

  return (
    <AssignmentContext.Provider
      value={{ assignments, addAssignment, toggleComplete, removeAssignment, pendingCount }}
    >
      {children}
    </AssignmentContext.Provider>
  );
}

export function useAssignments() {
  const ctx = useContext(AssignmentContext);
  if (!ctx) throw new Error("useAssignments must be used inside provider");
  return ctx;
}
