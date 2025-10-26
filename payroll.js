// info muna
    const infos = new URLSearchParams(window.location.search);
    const id_get = infos.get("iD");
    const last_name = infos.get("lname");
    const first_name = infos.get("fname");
    const middle_name = infos.get("mname");
    const position = infos.get("post");
    const rate = infos.get("RATE");
    const work_days = infos.get("trabaho");

// computation       

    const gross = rate * work_days;
    const sss = gross * 0.05;
    const pagibig = gross * 0.03;
    const philhealth = gross * 0.02;
    const tax = gross * 0.05;
    const totalDeduction = sss + pagibig + philhealth +tax;
    const net = gross - totalDeduction;

    

    document.getElementById("id_result").textContent = `ID: ${id_get}`;
    document.getElementById("full_name").textContent = `NAME:  ${first_name} ${middle_name} ${last_name}`;
    document.getElementById("position-result").textContent = `POSITION: ${position}`;
    document.getElementById("rate_info").textContent = `RATE: ${rate}`;
    document.getElementById("wdays_info").textContent = `DAYS: ${work_days}`;
    document.getElementById("gross_pay").textContent = `GROSS PAYS: ${gross}`;
    document.getElementById("SSs").textContent = `SSS (5%): ${sss}`;
    document.getElementById("pag_ibig").textContent = `PAG-IBIG (3%): ${pagibig}`;
    document.getElementById("philhealth").textContent = `PHILHEALTH (2%): ${philhealth}`;
    document.getElementById("tax").textContent = `TAX (5%): ${tax}`;
    document.getElementById("toatal_deduction").textContent = `TOTAL DEDUCTION: ${totalDeduction}`;
    document.getElementById("net_pay_basta").textContent = `NET PAY: ${net}`;
    






