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
// package org.allbinary.game.physics.velocity

@global export class NoDragVelocityBehavior extends VelocityBehaviorBase {

    jclassName(): string {
        return "org.allbinary.game.physics.velocity.NoDragVelocityBehavior";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NoDragVelocityBehavior.jclinitDone) return;
        const jsaved = JThrowable.take(); NoDragVelocityBehavior.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NoDragVelocityBehavior.jclinitDone = true;
        NoDragVelocityBehavior.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: NoDragVelocityBehavior | null = null;
    static get instance(): NoDragVelocityBehavior | null {
        NoDragVelocityBehavior.jclinit();
        return NoDragVelocityBehavior.jv_instance;
    }
    static set instance(value: NoDragVelocityBehavior | null) {
        NoDragVelocityBehavior.jclinit();
        NoDragVelocityBehavior.jv_instance = value;
    }
    static jclinit_instance(): void {
        NoDragVelocityBehavior.jv_instance = new NoDragVelocityBehavior().jinit_NoDragVelocityBehavior_0();
    }

    jinit_NoDragVelocityBehavior_0(): NoDragVelocityBehavior {
        super.jinit_VelocityBehaviorBase_0();
        return this;
    }
}

