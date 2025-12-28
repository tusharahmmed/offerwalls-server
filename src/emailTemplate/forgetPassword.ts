export const forgetPasswordTemplate = (link: string) => {
  return `
    
<p>Need to reset your password?</p>

<p>Click on the button below and set the new password by following the link.</p>
<a href="${link}" targer="_blank"><button style="background-color:blue;color:white;">Click Here</button></a>
<br/>
If you did not forget your password, you can ignore this email.

    `;
};
