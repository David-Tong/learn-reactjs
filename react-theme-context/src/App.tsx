import { useState } from "react";
import { PROFILES } from "./types";
import { ProfileConext } from "./profileContext";
import Profile from "./Profile";

export default function App() {
  const [selectProfile, setSelectProfile] = useState("");
  const currentProfile = PROFILES.find(
    (profile) => selectProfile === profile.name,
  );

  return (
    <>
      <>
        <h1>Select Profile</h1>
        <label>Select Profile : </label>
        <select
          id="selectProfile"
          value={selectProfile}
          onChange={(e) => {
            setSelectProfile(e.target.value);
          }}
        >
          <option></option>
          {PROFILES.map((profile) => (
            <option>{profile.name}</option>
          ))}
        </select>
      </>
      <>
        {currentProfile && (
          <ProfileConext.Provider value={currentProfile}>
            <Profile></Profile>
          </ProfileConext.Provider>
        )}
      </>
    </>
  );
}
