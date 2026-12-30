import { createContext } from "react";
import { Profile } from "./types";

const defaultProfile: Profile = { name: "", email: "" };
export const ProfileConext = createContext<Profile>(defaultProfile);
