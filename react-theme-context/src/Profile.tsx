import { useContext } from "react";
import { ProfileConext } from "./profileContext";

export default function Profile() {
  const profile = useContext(ProfileConext);
  return (
    <>
      <h1>User Profile</h1>
      <p>Name : {profile.name}</p>
      <p>Email : {profile.email}</p>
    </>
  );
}
