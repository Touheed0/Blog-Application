import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Box, Button, styled, TextField, Typography } from "@mui/material";

//Components
import { userSignup, userLogin } from "../../service/api";
import { DataContext } from "../../context/dataProvider";

//Styling
const MainContainer = styled(Box)`
    width: 400px;
    margin: auto;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
    margin-top: -49px;
`

const Image = styled("img")({
    width: 100,
    display: "flex",
    margin: "auto",
    paddingTop: "50px"
})

const Wrapper = styled(Box)`
    padding: 25px 35px;
    display: flex;
    flex-direction: column;
    gap: 20px;
`

const LoginButton = styled(Button)`
    text-transform: none;
    background-color: #fb641b;
    color: white;
    height: 48px;
    border-radius: 2px;
`

const SignupButton = styled(Button)`
    text-transform: none;
    background-color: white;
    color: #2874f0;
    height: 48px;
    border-radius: 2px;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
`

const Text = styled(Typography)`
    color: #878787;
    font-size: 14px;
`

function Login({ isUserAuthenticated }) {
    const imageURL = 'https://www.sesta.it/wp-content/uploads/2021/03/logo-blog-sesta-trasparente.png';

    const [account, toggleAccount] = useState("login");
    const [signup, setSignup] = useState({
        name: "",
        username: "",
        password: ""
    });
    const [login, setLogin] = useState({
        username: "",
        password: ""
    });
    const { setAccount } = useContext(DataContext);
    const navigate = useNavigate();




    function SignupToggle() {
        account === "signup" ? toggleAccount("login") : toggleAccount("signup");
    }

    function onInputChange(e) {
        setSignup({ ...signup, [e.target.name]: e.target.value });
    }

    const signupUser = async () => {
        //Signup Validations
        if (!signup.name || !signup.username || !signup.password) {
            toast.error("All fields are required!");
            return;
        }

        // Fetching Signup Api
        const response = await userSignup(signup);
        if (response) {
            toast.success("User signup successfully");
            toggleAccount("login");
        } else {
            toast.error("Failed signup");
        }
    }


    const onValueChange = (e) => {
        setLogin({ ...login, [e.target.name]: e.target.value });
    }

    const loginUser = async () => {
        //Login Validation
        if (!login.username || !login.password) {
            toast.error("All fields are required!");
            return;
        }

        //Fetching Login Api
        const response = await userLogin(login);
        if (response?.accessToken) {
            // Save tokens in localStorage
            localStorage.setItem("accessToken", response.accessToken);
            localStorage.setItem("refreshToken", response.refreshToken);
            setAccount({ username: response.username, name: response.name });

            isUserAuthenticated(true);

            toast.success("Login Successful");
            navigate("/");
        } else {
            toast.error(response?.error || "Login Failed");
        }
    };

    return (
        <>
            <MainContainer>
                <Box>
                    <Image src={imageURL} alt="login Image" />
                    {
                        account === "login" ?
                            <Wrapper>
                                <TextField variant="standard" label="Enter Username" name="username" onChange={(e) => { onValueChange(e) }} />

                                <TextField variant="standard" label="Enter Password" name="password" onChange={(e) => { onValueChange(e) }} />

                                <LoginButton variant="contained" onClick={() => { loginUser() }}>Login</LoginButton>

                                <Text style={{ textAlign: "center" }}>OR</Text>

                                <SignupButton onClick={() => { SignupToggle() }}>Create an Account</SignupButton>
                            </Wrapper>
                            :
                            <Wrapper>
                                <TextField variant="standard" onChange={(e) => { onInputChange(e) }} name="name" label="Enter Name" />

                                <TextField variant="standard" onChange={(e) => { onInputChange(e) }} name="username" label="Enter Username" />

                                <TextField variant="standard" onChange={(e) => { onInputChange(e) }} name="password" label="Enter Password" />

                                <SignupButton onClick={() => { signupUser() }}>Signup</SignupButton>
                                <Text style={{ textAlign: "center" }}>OR</Text>
                                <LoginButton variant="contained" onClick={() => { SignupToggle() }}>Already have an Account</LoginButton>
                            </Wrapper>
                    }
                </Box>
            </MainContainer>
        </>
    )
}

export default Login;