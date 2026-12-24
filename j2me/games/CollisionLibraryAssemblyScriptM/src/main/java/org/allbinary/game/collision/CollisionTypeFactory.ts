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
// package org.allbinary.game.collision

@global export class CollisionTypeFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.collision.CollisionTypeFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CollisionTypeFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); CollisionTypeFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CollisionTypeFactory.jclinitDone = true;
        CollisionTypeFactory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: CollisionTypeFactory | null = null;
    static get SINGLETON(): CollisionTypeFactory | null {
        CollisionTypeFactory.jclinit();
        return CollisionTypeFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: CollisionTypeFactory | null) {
        CollisionTypeFactory.jclinit();
        CollisionTypeFactory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        CollisionTypeFactory.jv_SINGLETON = new CollisionTypeFactory().jinit_CollisionTypeFactory_0();
    }
    NONE: CollisionType | null = null;
    DAMAGE: CollisionType | null = null;
    PICKUP: CollisionType | null = null;
    COLLISION: CollisionType | null = null;

    jfields_CollisionTypeFactory(): void {
    this.NONE = new CollisionType().jinit_CollisionType_1("None");
    this.DAMAGE = new CollisionType().jinit_CollisionType_1("Damage");
    this.PICKUP = new CollisionType().jinit_CollisionType_1("Pickup");
    this.COLLISION = new CollisionType().jinit_CollisionType_1("Collision");
    }

    jinit_CollisionTypeFactory_0(): CollisionTypeFactory {
        super.jinit_JObject_0();
        this.jfields_CollisionTypeFactory();
        return this;
    }
    

    static getInstance(): CollisionTypeFactory | null {
        return CollisionTypeFactory.SINGLETON;
    }
}

