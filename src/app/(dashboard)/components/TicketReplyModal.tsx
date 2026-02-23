// "use client";

// import {
//     Dialog,
//     DialogTitle,
//     DialogContent,
//     TextField,
//     DialogActions,
//     Button,
// } from "@mui/material";
// import { useState } from "react";
// import { ticketService } from "@/services/ticket.service";

// interface Props {
//     open: boolean;
//     ticketId: string;
//     onClose: () => void;
// }

// export default function TicketReplyModal({
//     open,
//     ticketId,
//     onClose,
// }: Props) {
//     const [message, setMessage] = useState("");

//     const handleReply = async () => {
//         await ticketService.reply(ticketId, message);
//         onClose();
//     };

//     return (
//         <Dialog open={open} onClose={onClose} fullWidth>
//             <DialogTitle>Reply Ticket</DialogTitle>

//             <DialogContent>
//                 <TextField
//                     multiline
//                     rows={4}
//                     fullWidth
//                     value={message}
//                     onChange={(e) => setMessage(e.target.value)}
//                 />
//             </DialogContent>

//             <DialogActions>
//                 <Button onClick={onClose}>Cancel</Button>
//                 <Button variant="contained" onClick={handleReply}>
//                     Send
//                 </Button>
//             </DialogActions>
//         </Dialog>
//     );
// }
