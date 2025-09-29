
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
    const cart = useSelector((state) => state.cart);
    const head = {
        display: 'flex',
        justifyContent: 'space-between',
        padding: 20,
        backgroundColor: 'lightblue',
        color: 'black',
        width: '100%',
        height: 'auto'
    }

    return (
        <div style={head}>
            <div style={{textAlign: 'center'}}>
            <h2>My Store</h2>
            </div>
            <Link to="/cart">
                Cart ({cart.length})
            </Link>
        </div>
    );
}

export default Header;