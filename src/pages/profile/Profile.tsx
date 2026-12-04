import { useGetMeQuery } from "../../entities/user/api/userApi"

export function ProfilePage() {
    const { data } = useGetMeQuery()
    return (
        <div>
            {data
                ?
                 <p>{data.email}</p>
                :
                <p>User not found</p>
            }
        </div>
    )
}