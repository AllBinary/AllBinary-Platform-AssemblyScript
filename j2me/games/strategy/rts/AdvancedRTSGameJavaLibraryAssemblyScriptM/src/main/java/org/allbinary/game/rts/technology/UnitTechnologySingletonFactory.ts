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

@global export class UnitTechnologySingletonFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.rts.technology.UnitTechnologySingletonFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (UnitTechnologySingletonFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); UnitTechnologySingletonFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        UnitTechnologySingletonFactory.jclinitDone = true;
        UnitTechnologySingletonFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: UnitTechnologySingletonFactory | null = null;
    static get instance(): UnitTechnologySingletonFactory | null {
        UnitTechnologySingletonFactory.jclinit();
        return UnitTechnologySingletonFactory.jv_instance;
    }
    static set instance(value: UnitTechnologySingletonFactory | null) {
        UnitTechnologySingletonFactory.jclinit();
        UnitTechnologySingletonFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        UnitTechnologySingletonFactory.jv_instance = new UnitTechnologySingletonFactory().jinit_UnitTechnologySingletonFactory_0();
    }
    damage: i32 = 0;
    health: i32 = 0;
    reload: i32 = 0;
    repair: i32 = 0;
    speed: i32 = 0;

    jfields_UnitTechnologySingletonFactory(): void {
    this.damage = 0;
    this.health = 0;
    this.reload = 0;
    this.repair = 0;
    this.speed = 0;
    }
    

    static getInstance(): UnitTechnologySingletonFactory | null {
        return UnitTechnologySingletonFactory.instance;
    }
    

    jinit_UnitTechnologySingletonFactory_0(): UnitTechnologySingletonFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_UnitTechnologySingletonFactory();
        return this;
    }
    

    init(): void {
        if (JThrowable.pending !== null) return;
        this.setDamage(0); if (JThrowable.pending !== null) return;
        this.setHealth(0); if (JThrowable.pending !== null) return;
        this.setReload(0); if (JThrowable.pending !== null) return;
        this.setRepair(0); if (JThrowable.pending !== null) return;
        this.setSpeed(0); if (JThrowable.pending !== null) return;
    }
    

    getDamage(): i32 {
        return this.damage;
    }
    

    setDamage(damage: i32): void {
        if (JThrowable.pending !== null) return;
        this.damage = damage;
    }
    

    getHealth(): i32 {
        return this.health;
    }
    

    setHealth(health: i32): void {
        if (JThrowable.pending !== null) return;
        this.health = health;
    }
    

    getReload(): i32 {
        return this.reload;
    }
    

    setReload(reload: i32): void {
        if (JThrowable.pending !== null) return;
        this.reload = reload;
    }
    

    getRepair(): i32 {
        return this.repair;
    }
    

    setRepair(repair: i32): void {
        if (JThrowable.pending !== null) return;
        this.repair = repair;
    }
    

    getSpeed(): i32 {
        return this.speed;
    }
    

    setSpeed(speed: i32): void {
        if (JThrowable.pending !== null) return;
        this.speed = speed;
    }
}

