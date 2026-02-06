import './index.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faBars, faBasketShopping, faCircleUser, faHeart, faShoppingCart} from '@fortawesome/free-solid-svg-icons'
import {Link, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'

const Headers = () => {
    const navigate = useNavigate()
    const onClickLogout = () => {
        Cookies.remove('jwt_token')
        navigate('/login')
    }
    return(
    <div className='HeaderContainer1'>
        <nav className='HeaderContainer2'>
            <div className='HeaderContainer3'>
                <FontAwesomeIcon icon={faBasketShopping} style={{color: "green", height: '5vh', width: "8vw"}} />
                <h1 className='HeaderText'>𝙶𝚛𝚘𝚌𝚎𝚛𝚢</h1>
            </div>
            <ul className='HeaderContainer4'>
                <li><Link className='HeaderLi' to='/'>𝖧𝗈𝗆𝖾</Link></li>                
                <li className='HeaderLi'><Link to='/Products' className='HeaderLi'>𝖯𝗋𝗈𝖽𝗎𝖼𝗍𝗌</Link></li>
                <Link className='HeaderLi' to='/category'><li className='HeaderLi'>𝖢𝖺𝗍𝖾𝗀𝗈𝗋𝗂𝖾𝗌</li></Link>
                <li className='HeaderLi'>𝖱𝖾𝗏𝗂𝖾𝗐</li>
            </ul>
            <ul className='HeaderButton'>
                <button className='HeaderIconBtn'>
                    <FontAwesomeIcon className='IconBtn' icon={faHeart} />
                </button>
                <Link to='/'>
                <button className='HeaderIconBtn'>
                    <FontAwesomeIcon className='IconBtn' icon={faShoppingCart}  />
                </button>
                </Link>
                <button type='button' onClick={onClickLogout} className='HeaderIconBtn'>
                    <FontAwesomeIcon className='IconBtn' icon={faCircleUser} />
                </button>
            </ul>
            <button className='HeaderIconBtn IconFaBar'>
                <FontAwesomeIcon className='IconBtn' icon={faBars}  />
            </button>
                
        </nav>
    </div>
)
}
export default Headers