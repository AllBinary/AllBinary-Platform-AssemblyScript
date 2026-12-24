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
// import org.allbinary.game.layer.CollidableCompositeLayer
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.string.StringMaker

@global export class DamageUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.game.combat.damage.DamageUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DamageUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); DamageUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DamageUtil.jclinitDone = true;
        DamageUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: DamageUtil | null = null;
    static get instance(): DamageUtil | null {
        DamageUtil.jclinit();
        return DamageUtil.jv_instance;
    }
    static set instance(value: DamageUtil | null) {
        DamageUtil.jclinit();
        DamageUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        DamageUtil.jv_instance = new DamageUtil().jinit_DamageUtil_0();
    }
    logUtil: LogUtil | null = null;
    COLLIDE: string | null = null;

    jfields_DamageUtil(): void {
    this.logUtil = LogUtil.getInstance();
    this.COLLIDE = "collide";
    }
    

    static getInstance(): DamageUtil | null {
        return DamageUtil.instance;
    }
    

    jinit_DamageUtil_0(): DamageUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_DamageUtil();
        return this;
    }
    

    process(damageableInterface: DamageableInterface | null, damageableInterface2: DamageableInterface | null): void {
        if (JThrowable.pending !== null) return;
        damageableInterface!.damage(damageableInterface2!.getDamage(0), 0); if (JThrowable.pending !== null) return;
    }
    

    debugDamage(collidableInterfaceCompositeInterface1: CollidableCompositeLayer | null, collidableInterfaceCompositeInterface: CollidableCompositeLayer | null): void {
        if (JThrowable.pending !== null) return;
        let collidableDestroyableDamageableLayer: CollidableDestroyableDamageableLayer | null = changetype<CollidableDestroyableDamageableLayer | null>(collidableInterfaceCompositeInterface);
        let damage: i32 = collidableDestroyableDamageableLayer!.getDamage(0); if (JThrowable.pending !== null) return;
        if (damage > 20000) {
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
            stringBuffer!.append("Collision "); if (JThrowable.pending !== null) return;
            stringBuffer!.append(JObject.jtoString(collidableInterfaceCompositeInterface1)); if (JThrowable.pending !== null) return;
            stringBuffer!.append(" with: "); if (JThrowable.pending !== null) return;
            stringBuffer!.append(JObject.jtoString(collidableInterfaceCompositeInterface)); if (JThrowable.pending !== null) return;
            stringBuffer!.append(" damage: "); if (JThrowable.pending !== null) return;
            stringBuffer!.appendint(damage); if (JThrowable.pending !== null) return;
            this.logUtil!.putF(JObject.jtoString(stringBuffer), collidableInterfaceCompositeInterface1, this.COLLIDE); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

