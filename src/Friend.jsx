export default function Friend({friend}){
    const { name, email } = friend;
    return (
        <div className="card">
            <h4>Name: {name}</h4>
            <h5>Email: {email}</h5>
        </div>
    )
}