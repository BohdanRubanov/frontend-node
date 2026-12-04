import {Route , Routes } from 'react-router'
import { CatalogPage } from '../../pages/catalog/CatalogPage'
import { MainLayout } from '../layouts/MainLayout'
import { NotFoundPage } from '../../pages/not-found/NotFoundPage'
import { LoginPage } from '../../pages/login/LoginPage'
import { ProfilePage } from '../../pages/profile/Profile'
import { RegisterPage } from '../../pages/register/RegisterPage'

export function AppRouter(){
    return(
        <Routes> 
            <Route path='/' element={<MainLayout/>}>
                <Route index element={<CatalogPage/>}/>
                <Route path='login' element={<LoginPage/>}/>
                <Route path='register' element={<RegisterPage/>}/>
                <Route path='profile' element={<ProfilePage/>}/>
                <Route path='*' element={<NotFoundPage/>}/>
            </Route>
        </Routes>
    )
}