import profileData from "../api/profileData.json";

export const Profile = () => {
  return (
    <>
      <h1>Profile Information</h1>
      {profileData.map((curElem) => (
        <ProfileCard
          key={curElem.id} 
          curElem={curElem}
          expert={
            <div>
              <strong>React Js</strong>
            </div>
          }
        >
          <p>about : this is brilient student</p>
          <p>marks : 100%</p>
        </ProfileCard>
      ))}
    </>
  );
};

function ProfileCard({ curElem, expert, children }) {
  return (
    <>
      <p>Name : {curElem.name}</p>
      <p>Age : {curElem.age}</p>
      <p>Gender : {curElem.gender}</p>
      <p>Expert {expert}</p>
      <div>{children}</div>
      <div>----------------------------------------------</div>
    </>
  );
}
