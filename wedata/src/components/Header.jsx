import React from 'react'
import imgs from '../assets/imgs/wedata.logo.png'
import './Header.css'


function Header() {
  return (
    <div className='navHeader'>
        <img className='logo' src={imgs} alt="Logo weData" />
        <div className='div-botao'> 
        <button className='mySelf' onClick={''}>Meu perfil</button>
        <button className='allusers' onClick={''}>Outros perfis</button>
        </div>
    </div>
  )
}

export default Header