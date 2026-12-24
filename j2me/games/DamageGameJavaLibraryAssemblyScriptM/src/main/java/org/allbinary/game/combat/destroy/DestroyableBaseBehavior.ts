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
// package org.allbinary.game.combat.destroy
// import org.allbinary.string.CommonStrings

@global export class DestroyableBaseBehavior extends JObject implements DestroyableInterface {

    jclassName(): string {
        return "org.allbinary.game.combat.destroy.DestroyableBaseBehavior";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DestroyableBaseBehavior.jclinitDone) return;
        const jsaved = JThrowable.take(); DestroyableBaseBehavior.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DestroyableBaseBehavior.jclinitDone = true;
        DestroyableBaseBehavior.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: DestroyableBaseBehavior | null = null;
    static get instance(): DestroyableBaseBehavior | null {
        DestroyableBaseBehavior.jclinit();
        return DestroyableBaseBehavior.jv_instance;
    }
    static set instance(value: DestroyableBaseBehavior | null) {
        DestroyableBaseBehavior.jclinit();
        DestroyableBaseBehavior.jv_instance = value;
    }
    static jclinit_instance(): void {
        DestroyableBaseBehavior.jv_instance = new DestroyableBaseBehavior().jinit_DestroyableBaseBehavior_0();
    }

    jinit_DestroyableBaseBehavior_0(): DestroyableBaseBehavior {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): DestroyableBaseBehavior | null {
        return DestroyableBaseBehavior.instance;
    }
    

    getName(): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp(JObject.jclassOf(this)).getName();
    }
    

    isDestroyed(): bool {
        if (JThrowable.pending !== null) return false;
        { JThrowable.raise(new JException().jinit_JException_1(jnp<CommonStrings | null>(CommonStrings.getInstance()).NOT_IMPLEMENTED)); return false; }
        return false;
    }
    

    setDestroyed(destroyed: bool): void {
    }
}

