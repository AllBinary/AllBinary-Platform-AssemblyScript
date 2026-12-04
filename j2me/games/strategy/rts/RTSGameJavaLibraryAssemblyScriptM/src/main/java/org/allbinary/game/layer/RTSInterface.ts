/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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
// package org.allbinary.game.layer

@global export interface RTSInterface {
    

    isSelfUpgradeable(): bool;
    

    isCompleted(): bool;
    

    getPercentComplete(): i32;
    

    getLevel(): i32;
    

    getMaxLevel(): i32;
    

    getCost(): i32;
    

    downgrade(): void;
    

    getDowngradeCost(): i32;
    

    isDowngradeable(): bool;
    

    getUpgradeCost(): i32;
    

    isUpgradeable(): bool;
    

    upgrade(): void;
}

