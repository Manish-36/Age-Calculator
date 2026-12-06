const birthdayEl = document.getElementById("birthday");

const btnEl = document.getElementById("btn");

const resultEl = document.getElementById("result");

function getAge(birthdayValue)
{
    const currentDate = new Date();
    
    const birthdayDate = new Date(birthdayValue);

    let age = currentDate.getFullYear() - birthdayDate.getFullYear();

    const month = currentDate.getMonth() - birthdayDate.getMonth();

    if(age < 0 || (age==0 && month<0))
    {
        return -1;
    }
    
    if(month < 0 || (month === 0 && (currentDate.getDate()-birthdayDate.getDate())<0) )
    {
        age--;
    }

    return age;
    
}

function calculateAge()
{
    const birthdayValue = birthdayEl.value;

    if(birthdayValue === "")
    {
        alert("Please enter your birthday!")
    }
    else
    {
        let age = getAge(birthdayValue);
        
        if(age===-1)
        {
            alert("Enter a valid birthday!!!");
        }
        else{
            resultEl.innerText = `Your age is ${age} ${age>1 ? "years " : "year "}old` ;
        }

    }

}

btnEl.addEventListener("click",calculateAge);