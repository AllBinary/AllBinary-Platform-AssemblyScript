/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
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
// package org.allbinary.game.physics.acceleration
// import org.allbinary.game.physics.velocity.BasicVelocityProperties

@global export class GravityUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.game.physics.acceleration.GravityUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GravityUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); GravityUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GravityUtil.jclinitDone = true;
        GravityUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GravityUtil | null = null;
    static get instance(): GravityUtil | null {
        GravityUtil.jclinit();
        return GravityUtil.jv_instance;
    }
    static set instance(value: GravityUtil | null) {
        GravityUtil.jclinit();
        GravityUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        GravityUtil.jv_instance = new GravityUtil().jinit_GravityUtil_0();
    }
    GAME_GRAVITY_VELOCITY: i32 = 0;
    MAX_GAME_VELOCITY: i32 = 0;

    jfields_GravityUtil(): void {
    this.GAME_GRAVITY_VELOCITY = 1800;
    this.MAX_GAME_VELOCITY = 18000;
    }

    jinit_GravityUtil_0(): GravityUtil {
        super.jinit_JObject_0();
        this.jfields_GravityUtil();
        return this;
    }
    

    static getInstance(): GravityUtil | null {
        return GravityUtil.instance;
    }
    

    process(velocityProperties: BasicVelocityProperties | null, customGravity: i32): void {
        if (JThrowable.pending !== null) return;
        jnp<BasicDecimal | null>(velocityProperties!.getVelocityYBasicDecimalP()).addint(customGravity); if (JThrowable.pending !== null) return;
    }
}

