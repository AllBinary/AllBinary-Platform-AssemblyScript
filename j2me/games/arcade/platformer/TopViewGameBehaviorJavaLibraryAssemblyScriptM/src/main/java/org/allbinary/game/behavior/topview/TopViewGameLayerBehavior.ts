/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// package org.allbinary.game.behavior.topview
// import org.allbinary.game.layer.behavior.GameLayerBehavior
// import org.allbinary.game.physics.acceleration.BasicAccelerationProperties
// import org.allbinary.game.physics.velocity.VelocityProperties

@global export class TopViewGameLayerBehavior extends GameLayerBehavior {

    jclassName(): string {
        return "org.allbinary.game.behavior.topview.TopViewGameLayerBehavior";
    }
    maxGravityActionIndex: i32 = 0;
    isJumpAction: bool = false;
    isJumpOver: bool = false;
    isFallingWithoutJumpAttempt: bool = false;
    gravityActionIndex: i32 = 0;

    jfields_TopViewGameLayerBehavior(): void {
    
    this.isJumpAction = true;
    this.isJumpOver = false;
    this.isFallingWithoutJumpAttempt = false;
    this.gravityActionIndex = 0;
    }
    

    jinit_TopViewGameLayerBehavior_1(maxGravityActionIndex: i32): TopViewGameLayerBehavior {
        if (JThrowable.pending !== null) return this;
        super.jinit_GameLayerBehavior_0();
        this.jfields_TopViewGameLayerBehavior();
        this.maxGravityActionIndex = maxGravityActionIndex;
        return this;
    }
    

    gravity(): void {
        if (JThrowable.pending !== null) return;
        if (this.gravityActionIndex == 0) {
            this.gravityActionIndex++;
            this.isFallingWithoutJumpAttempt = true;
        }
    }
    

    land(velocityProperties: VelocityProperties | null): void {
        if (JThrowable.pending !== null) return;
        jnp(velocityProperties!.getVelocityYBasicDecimalP()).setint(0); if (JThrowable.pending !== null) return;
        this.landReset(); if (JThrowable.pending !== null) return;
    }
    

    landReset(): void {
        if (JThrowable.pending !== null) return;
        this.gravityActionIndex = 0;
        this.isFallingWithoutJumpAttempt = false;
        this.isJumpAction = true;
        this.isJumpOver = false;
    }
    

    up(velocityProperties: VelocityProperties | null, acceleration: BasicAccelerationProperties | null, jumpBehavior: InitialJumpBehavior | null, accelerationMultiplier: i32): void {
        if (JThrowable.pending !== null) return;
        if (!this.isJumpOver) {
            if (this.gravityActionIndex < this.maxGravityActionIndex) {
                let acceleration2: i32 = -acceleration!.getForward() * accelerationMultiplier; if (JThrowable.pending !== null) return;
                jnp(velocityProperties!.getVelocityYBasicDecimalP()).addint(acceleration2); if (JThrowable.pending !== null) return;
                velocityProperties!.limitXYToForwardAndReverseMaxVelocity(); if (JThrowable.pending !== null) return;
                this.gravityActionIndex++;
            } else {
            } if (JThrowable.pending !== null) return;
        } else {
        } if (JThrowable.pending !== null) return;
        if (this.isJumpAction) {
            jumpBehavior!.process(); if (JThrowable.pending !== null) return;
            this.isJumpAction = false;
        } if (JThrowable.pending !== null) return;
    }
    

    inputFrames(velocityProperties: VelocityProperties | null): void {
        if (JThrowable.pending !== null) return;
        if (this.gravityActionIndex > 0 && jnp(velocityProperties!.getVelocityYBasicDecimalP()).getUnscaled() > (<i64>0)) { if (JThrowable.pending !== null) return;
            this.isJumpOver = true;
        } if (JThrowable.pending !== null) return;
    }
}

