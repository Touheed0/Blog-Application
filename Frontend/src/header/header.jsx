import { Link } from "react-router-dom";
import { AppBar, styled, Toolbar } from "@mui/material";
import toast from "react-hot-toast";


//Styling
const Component = styled(AppBar)`
    background-color: white;
    /* color: black; */
`

const Container = styled(Toolbar)`
    justify-content: center;
    gap: 20px;
    & > a{
        text-decoration: none;
        color: black;
    }
`

const Header = () => {

    const Logout = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        toast.success("Logout Successfully");

    }
    return (
        <>
            <Component>
                <Container>
                    <Link to="/">HOME</Link>
                    <Link to="/about">ABOUT</Link>
                    <Link to="/contact">CONTACT</Link>
                    <Link to="/login" onClick={() => { Logout(); }}>LOGOUT</Link>
                </Container>
            </Component>
        </>
    )
}

export default Header;