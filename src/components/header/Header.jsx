import { AppBar, Toolbar, styled, Button } from '@mui/material'; 
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

import { API } from '../../service/api'; // Adjust the path to your API service

const Component = styled(AppBar)`
    background: #FFFFFF;
    color: black;
`;

const Container = styled(Toolbar)`
    justify-content: center;
    & > a {
        padding: 20px;
        color: #000;
        text-decoration: none;
    }
`;

const Header = () => {
    const navigate = useNavigate();

    const logout = async () => {
        const refreshToken = localStorage.getItem('refreshToken');
        if (!refreshToken) {
            navigate('/login');
            return;
        }

        try {
            const response = await API.logoutUser({ token: refreshToken });
            if (response.status === 204 || response.status === 200) {
                // Clear tokens from storage
                localStorage.removeItem('refreshToken');
                localStorage.removeItem('accessToken');
                // Redirect to login or account page
                navigate('/login');
            } else {
                console.error('Logout failed', response);
            }
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    return (
        <Component>
            <Container>
                <Link to='/'>HOME</Link>
                <Link to='/about'>ABOUT</Link>
                <Link to='/contact'>CONTACT</Link>
                {/* Use a button for logout */}
                <Button onClick={logout} style={{ color: 'black', textTransform: 'none' }}>
                    LOGOUT
                </Button>
            </Container>
        </Component>
    );
};

export default Header;
