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
// package org.allbinary.game.combat.damage

@global export class DamageableBaseBehavior extends JObject implements DamageableInterface {

    jclassName(): string {
        return "org.allbinary.game.combat.damage.DamageableBaseBehavior";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DamageableBaseBehavior.jclinitDone) return;
        const jsaved = JThrowable.take(); DamageableBaseBehavior.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DamageableBaseBehavior.jclinitDone = true;
        DamageableBaseBehavior.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: DamageableBaseBehavior | null = null;
    static get instance(): DamageableBaseBehavior | null {
        DamageableBaseBehavior.jclinit();
        return DamageableBaseBehavior.jv_instance;
    }
    static set instance(value: DamageableBaseBehavior | null) {
        DamageableBaseBehavior.jclinit();
        DamageableBaseBehavior.jv_instance = value;
    }
    static jclinit_instance(): void {
        DamageableBaseBehavior.jv_instance = new DamageableBaseBehavior().jinit_DamageableBaseBehavior_0();
    }

    jinit_DamageableBaseBehavior_0(): DamageableBaseBehavior {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): DamageableBaseBehavior | null {
        return DamageableBaseBehavior.instance;
    }
    

    getName(): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp(JObject.jclassOf(this)).getName();
    }
    

    damage(damage: i32, damageType: i32): void {
    }
    

    getDamage(damageType: i32): i32 {
        return 6000;
    }
}

