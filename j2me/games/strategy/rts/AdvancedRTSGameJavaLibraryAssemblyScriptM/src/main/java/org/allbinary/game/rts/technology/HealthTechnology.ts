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

@global export class HealthTechnology extends JObject implements RTSInterface {

    jclassName(): string {
        return "org.allbinary.game.rts.technology.HealthTechnology";
    }
    level: i32 = 0;
    maxLevel: i32 = 0;

    jfields_HealthTechnology(): void {
    this.level = 0;
    
    }
    

    jinit_HealthTechnology_1(maxLevel: i32): HealthTechnology {
        super.jinit_JObject_0();
        this.jfields_HealthTechnology();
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
        return (this.getLevel() * this.getLevel()) * 1000;
    }
    

    isUpgradeable(): bool {
        if (this.getLevel() < this.getMaxLevel()) {
            return true;
        } else {
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    upgrade(): void {
        this.level++;
        let unitTechnologySingletonFactory: UnitTechnologySingletonFactory | null = UnitTechnologySingletonFactory.getInstance(); if (JThrowable.pending !== null) return;
        unitTechnologySingletonFactory!.setHealth(unitTechnologySingletonFactory!.getHealth() + (this.getLevel() * 100)); if (JThrowable.pending !== null) return;
    }
    

    isSelfUpgradeable(): bool {
        return false;
    }
}

