import { useContext, useEffect, useState } from "react";
import { Box, Button, styled, TextareaAutosize, Typography } from "@mui/material";
import toast from "react-hot-toast";

//Material Icons
import DeleteIcon from '@mui/icons-material/Delete';

//Components
import { DataContext } from "../../context/dataProvider";
import { deleteComment, getAllComments, newComment } from "../../service/api";

//Styling
const Container = styled(Box)`
    margin-top: 100px;
    display: flex;
    /* align-items: center; */
`

const Image = styled("img")({
    width: 50,
    height: 50,
    borderRadius: "100%"
})

const InputFieldStyling = styled(TextareaAutosize)`
    width: 100%;
   margin: 0 20px;
`

const CommentsContainer = styled(Box)`
    margin-top: 30px;
    background: #f5f5f5;
    padding: 10px;
`

const Child1 = styled(Box)`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 5px;
`

const Name = styled(Typography)`
    font-weight: 600;
    font-size: 18px;
`

const DateStyling = styled(Typography)`
    color: #878787;
    font-size: 14px;
`

const Comments = ({ post }) => {

    const [comment, setComment] = useState({
        name: "",
        postId: "",
        comments: "",
        date: new Date()
    });
    const { account } = useContext(DataContext);
    const [comments, setComments] = useState([]);

    const handleChange = (e) => {
        setComment({
            ...comment,
            name: account.username,
            postId: post,
            comments: e.target.value
        })
    }

    useEffect(() => {
        const getData = async () => {
            const response = await getAllComments(post._id);

            //Call Api
            if (response) {
                // toast.success("Get all comments successfully");
                setComments(response);
            }
        }
        getData();
    }, [post])


    const AddComment = async (e) => {
        //Validation
        if (!comment.comments) {
            return toast.error("Comment is required!");
        }

        //Call Api
        const response = await newComment(comment);
        if (response) {
            toast.success("Comment save successfully")
            setComment({ ...comment, comments: "" })

            //When we add comment then auto add comment
            const update = await getAllComments(post._id);
            if (update) {
                setComments(update);
            }
        }
    }

    const removeComment = async (id) => {
        const response = await deleteComment(id);

        if (response) {
            toast.success("Comment deleted successfully");

            //When we delete comment then auto delete comment
            const update = await getAllComments(post._id);
            if (update) {
                setComments(update);
            }
        }
    }

    const url = 'https://static.thenounproject.com/png/12017-200.png'
    return (
        <>
            <Container>
                <Image src={url} alt="DP Image" />

                <InputFieldStyling minRows={3} placeholder="What's in your mind" value={comment.comments} onChange={(e) => { handleChange(e); }} />

                <Button variant="contained" size="medium" style={{ height: 40 }} onClick={(e) => { AddComment(e); }}>Post</Button>
            </Container>

            <Box>
                {
                    comments && comments.length > 0 && comments.map(comment => (
                        <CommentsContainer key={comment._id}>
                            <Child1>
                                <Name>{comment.name}</Name>
                                <DateStyling>{new Date(comment.date).toDateString()}</DateStyling>
                                {
                                    comment.name === account.username &&
                                    <DeleteIcon onClick={() => { removeComment(comment._id); }} />
                                }
                            </Child1>

                            <Box>
                                <Typography>{comment.comments}</Typography>
                            </Box>
                        </CommentsContainer>
                    ))
                }
            </Box>
        </>
    )
}

export default Comments;