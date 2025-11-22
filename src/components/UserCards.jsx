const UserCards = ({users}) => {
  return (
    <>
    <section className="form-style form-style-title"> User Details
        {users.map((users, index) => (
        <div key={index}>
        <h5 className="h3">{users.name}</h5>
        <h5 className="h3">{users.email}</h5>
        <h5 className="h3">{users.password}</h5>
        </div>
        ))}
        </section>
    </>
  );
};

export default UserCards;