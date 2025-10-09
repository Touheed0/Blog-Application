import { Link, useSearchParams } from "react-router-dom";
import { Button, styled, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";

//Components
import { categories } from "../../constants/data";

//Styling
const TableStyling = styled(Table)`
    border: 1px solid rgba(224,224,224,1);
`

const ButtonStyling = styled(Button)`
    margin: 20px;
    width: 85%;
    background-color: #6495ED;
    color: white;
`

const StyledLink = styled(Link)`
    text-decoration: none;
    color: inherit;
`

const Categories = () => {

    const [searchParams] = useSearchParams();
    const category = searchParams.get("category");
    
    return (
        <>
            <StyledLink to={`/create?category=${category || ""}`}>
                <ButtonStyling variant="contained">Create Blog</ButtonStyling>
            </StyledLink>

            <TableStyling>
                <TableHead>
                    <TableRow>
                        <TableCell>
                            <StyledLink to="/">All Catagoties</StyledLink>
                        </TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {
                        categories.map(catagory => (
                            <TableRow key={catagory.id}>
                                <TableCell>
                                    <StyledLink to={`/?category=${catagory.type}`}>
                                        {catagory.type}
                                    </StyledLink>
                                </TableCell>
                            </TableRow>
                        ))
                    }
                </TableBody>
            </TableStyling>
        </>
    )
}

export default Categories;