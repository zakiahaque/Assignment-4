function woodQuantity(chairQuantity,tableQuantity,bedQuantity){
    const perChairWood = 3;
    const perTableWood = 5;
    const perBedWood = 4;

    const chairTotalWood = chairQuantity * perChairWood;
    const tableTotalWood = tableQuantity * perTableWood;
    const bedTotalWood = bedQuantity * perBedWood ;

    const totalWood = chairTotalWood + tableTotalWood +bedTotalWood;

    return totalWood ;
}

console.log(woodQuantity(10,12,50))
