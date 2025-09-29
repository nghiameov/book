import React from 'react'
import { useSelector } from 'react-redux'
import Breadcrumd from '../components/Breadcrumd'

export default function Account() {
    const userState = useSelector(state=>state.auth.user)
    return (
        <>
            <Breadcrumd title="Tài khoản của bạn"/>
            <div className='container py-5'>
                <h3 className='title_pr'>TÀI KHOẢN CỦA BẠN</h3>
                <div className="py-3">
                    <p><strong>Tên : </strong>{userState?.name}</p>
                    <p><strong>Email : </strong>{userState?.email}</p>
                    <p><strong>Địa chỉ : </strong>{userState?.address}</p>
                    <p><strong>Số điện thoại : </strong>{userState?.mobile}</p>
                </div>
            </div>
        </>
    )
}
