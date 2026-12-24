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
// package org.allbinary.game.layer
// import org.allbinary.logic.math.SmallIntegerSingletonFactory

@global export class Driver extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.Driver";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (Driver.jclinitDone) return;
        const jsaved = JThrowable.take(); Driver.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        Driver.jclinitDone = true;
        Driver.jclinit_NULL_DRIVER(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_DRIVER: Driver | null = null;
    static get NULL_DRIVER(): Driver | null {
        Driver.jclinit();
        return Driver.jv_NULL_DRIVER;
    }
    static set NULL_DRIVER(value: Driver | null) {
        Driver.jclinit();
        Driver.jv_NULL_DRIVER = value;
    }
    static jclinit_NULL_DRIVER(): void {
        Driver.jv_NULL_DRIVER = new Driver().jinit_Driver_3(jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(0), jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(0), new Aggression().jinit_Aggression_3(jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(0), jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(0), jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(0)));
    }
    turnSpeed: JInteger | null = null;
    trackPathSelectionSkill: JInteger | null = null;
    aggression: Aggression | null = null;

    jfields_Driver(): void {
    this.turnSpeed = jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(0);
    this.trackPathSelectionSkill = jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(0);
    
    }
    

    jinit_Driver_3(turnSpeed: JInteger | null, trackPathSelectionSkill: JInteger | null, aggression: Aggression | null): Driver {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_Driver();
        this.setTurnSpeed(turnSpeed); if (JThrowable.pending !== null) return this;
        this.setTrackPathSelectionSkill(trackPathSelectionSkill); if (JThrowable.pending !== null) return this;
        this.aggression = aggression;
        return this;
    }
    

    getTurnSpeed(): JInteger | null {
        return this.turnSpeed;
    }
    

    setTurnSpeed(turnSpeed: JInteger | null): void {
        if (JThrowable.pending !== null) return;
        this.turnSpeed = turnSpeed;
    }
    

    getTrackPathSelectionSkill(): JInteger | null {
        return this.trackPathSelectionSkill;
    }
    

    setTrackPathSelectionSkill(trackPathSelectionSkill: JInteger | null): void {
        if (JThrowable.pending !== null) return;
        this.trackPathSelectionSkill = trackPathSelectionSkill;
    }
    

    getAggression(): Aggression | null {
        return this.aggression;
    }
    

    setAggression(aggression: Aggression | null): void {
        if (JThrowable.pending !== null) return;
        this.aggression = aggression;
    }
}

