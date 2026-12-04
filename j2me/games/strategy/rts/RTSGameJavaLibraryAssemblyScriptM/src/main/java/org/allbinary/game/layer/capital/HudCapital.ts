/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2002 AllBinary 
 *  
 * By agreeing to this license you and any business entity you represent are 
 * legally bound to the AllBinary Open License Version 1 legal agreement. 
 *  
 * You may obtain the AllBinary Open License Version 1 legal agreement from 
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository. 
 *  
 * Created By: Travis Berthelot 
 *   
 */
// Generated Code Do Not Modify
// package org.allbinary.game.layer.capital
// import org.allbinary.game.ag.layer.hud.basic.NumberStringHud

@global export class HudCapital extends Capital {

    jclassName(): string {
        return "org.allbinary.game.layer.capital.HudCapital";
    }
    capitalGraphic: NumberStringHud | null = null;

    jfields_HudCapital(): void {
    
    }
    

    jinit_HudCapital_1(moneyGraphic: NumberStringHud | null): HudCapital {
        super.jinit_Capital_0();
        this.jfields_HudCapital();
        this.capitalGraphic = moneyGraphic;
        return this;
    }
    

    removeMoney(points: i32): void {
        super.removeMoney(points); if (JThrowable.pending !== null) return;
        this.capitalGraphic!.reduce(points); if (JThrowable.pending !== null) return;
    }
    

    getTotalMoney(): i32 {
        return this.capitalGraphic!.get();
    }
    

    addMoney(points: i32): void {
        super.addMoney(points); if (JThrowable.pending !== null) return;
        this.capitalGraphic!.add(points); if (JThrowable.pending !== null) return;
    }
}

