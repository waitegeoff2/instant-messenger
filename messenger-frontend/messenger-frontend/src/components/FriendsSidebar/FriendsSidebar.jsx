

export default function FriendsSidebar({ friends }) {
    //accept friends prop
    //ADD FRIEND MODAL

    return (
        <>
        <button>Add new contact.</button>
        <div className="friends-list">
            {
                friends.map(friends)
            }
        </div>
        </>
    )
}