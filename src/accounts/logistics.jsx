import { Avatar, Button, Card, CardActions, CardContent, CardHeader, Chip, Divider, ListItemText, Stack, TextField, Typography } from "@mui/material";





// to be exported
function VehicleCard(props){
const {image, reg_number, color, milage, last_service,history, isIdle,milage_on_service} = props.values;
return(
    <Card>

        <CardHeader avatar={<Avatar>V</Avatar>}
        title={reg_number}
        subheader={isIdle?<Chip label='available'/>:<Chip label='busy'/>}
        />
        <CardContent>
            <ListItemText primary={milage} secondary='milage'/>
            <ListItemText primary={last_service} secondary='date serviced'/>
            <ListItemText primary={milage_on_service} secondary='milage at service'/>
            <ListItemText primary={milage_on_service} secondary='distance left'/>
        </CardContent>
        <CardActions>
            <Button variant="outlined">Task</Button>
            <Button variant="outlined">Assign</Button>
            <Button variant="outlined">View</Button>
        </CardActions>
    </Card>
)
}

function VehicleRegistration(){
    return(
        <Stack rowGap={1}>
            <Typography>Vehicle Registration</Typography>
            <Divider />
            <TextField placeholder="Registration Number"/>
            <TextField placeholder="Color"/>
            <TextField placeholder="Milage"/>
            <TextField placeholder="Last serviced"/>
            <TextField placeholder="passenger capacity"/>
            <TextField placeholder="load capacity"/>
            <TextField placeholder="average distance per liter"/>
            <TextField placeholder="average distance per liter"/>
        </Stack>
    )
}