<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <script>
        function sum()
        {
            let age=parseInt(prompt("enter value of a"));
           

            if(age>=18)
        {
            let c=confirm("do you want to submit your response");
             if(c)
            {
                alert("your res is submitted");
            }
            else{
                alert("Thank You!")
            }
        }
        else{
            alert("You are not eligible")
        }
        }

    </script>
</head>
<body>
   <input type="button" onclick="sum()" value="RESULT" name="" id=""> 
</body>
</html>