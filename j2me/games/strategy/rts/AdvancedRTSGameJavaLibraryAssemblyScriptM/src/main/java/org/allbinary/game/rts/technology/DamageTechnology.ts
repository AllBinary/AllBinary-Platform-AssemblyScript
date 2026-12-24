/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.rts.technology
// import org.allbinary.game.layer.RTSInterface

@global export class DamageTechnology extends JObject implements RTSInterface {

    jclassName(): string {
        return "org.allbinary.game.rts.technology.DamageTechnology";
    }
    level: i32 = 0;
    maxLevel: i32 = 0;

    jfields_DamageTechnology(): void {
    this.level = 0;
    
    }
    

    jinit_DamageTechnology_1(maxLevel: i32): DamageTechnology {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_DamageTechnology();
        this.maxLevel = maxLevel;
        return this;
    }
    

    isCompleted(): bool {
        return false;
    }
    

    getPercentComplete(): i32 {
        return 0;
    }
    

    getLevel(): i32 {
        return this.level;
    }
    

    getMaxLevel(): i32 {
        return this.maxLevel;
    }
    

    getCost(): i32 {
        return 0;
    }
    

    downgrade(): void {
    }
    

    getDowngradeCost(): i32 {
        return 0;
    }
    

    isDowngradeable(): bool {
        return false;
    }
    

    getUpgradeCost(): i32 {
        if (JThrowable.pending !== null) return 0;
        return (this.getLevel() * this.getLevel()) * 1000;
    }
    

    isUpgradeable(): bool {
        if (JThrowable.pending !== null) return false;
        if (this.getLevel() < this.getMaxLevel()) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    upgrade(): void {
        if (JThrowable.pending !== null) return;
        this.level++;
        let unitTechnologySingletonFactory: UnitTechnologySingletonFactory | null = UnitTechnologySingletonFactory.getInstance(); if (JThrowable.pending !== null) return;
        unitTechnologySingletonFactory!.setDamage(unitTechnologySingletonFactory!.getDamage() + (this.getLevel() * 100)); if (JThrowable.pending !== null) return;
    }
    

    isSelfUpgradeable(): bool {
        return false;
    }
}

