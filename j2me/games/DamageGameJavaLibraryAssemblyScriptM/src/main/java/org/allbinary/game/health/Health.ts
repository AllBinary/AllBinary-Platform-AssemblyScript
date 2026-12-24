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
// package org.allbinary.game.health
// import org.allbinary.logic.communication.log.ForcedLogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.string.CommonSeps

@global export class Health extends JObject implements HealthInterface {

    jclassName(): string {
        return "org.allbinary.game.health.Health";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (Health.jclinitDone) return;
        const jsaved = JThrowable.take(); Health.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        Health.jclinitDone = true;
        Health.jclinit_NULL_HEALTH(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_HEALTH: Health | null = null;
    static get NULL_HEALTH(): Health | null {
        Health.jclinit();
        return Health.jv_NULL_HEALTH;
    }
    static set NULL_HEALTH(value: Health | null) {
        Health.jclinit();
        Health.jv_NULL_HEALTH = value;
    }
    static jclinit_NULL_HEALTH(): void {
        Health.jv_NULL_HEALTH = new Health().jinit_Health_1(0);
    }
    @lazy static readonly NAME: string | null = "Health Resource";
    @lazy static readonly HEALTH_LABEL: string | null = "Health: ";
    @lazy static readonly MAX_HEALTH_LABEL: string | null = " Max: ";
    health: i32 = 0;
    maxHealth: i32 = 0;
    healthListenerInterface: HealthListenerInterface | null = null;

    jfields_Health(): void {
    this.health = 0;
    this.maxHealth = 0;
    this.healthListenerInterface = NullHealthListener.NULL_HEALTH_LISTENER;
    }
    

    jinit_Health_1(maxHealth: i32): Health {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_Health();
        this.setMaxHealth(maxHealth); if (JThrowable.pending !== null) return this;
        this.setHealth(maxHealth); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    heal(ahealth: i32): void {
        if (JThrowable.pending !== null) return;
        let newHealth: i32 = this.getHealth() + ahealth; if (JThrowable.pending !== null) return;
        if (newHealth > this.getMaxHealth()) { if (JThrowable.pending !== null) return;
            this.setHealth(this.getMaxHealth()); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            this.setHealth(newHealth); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    healMax(): void {
        if (JThrowable.pending !== null) return;
        this.setHealth(this.getMaxHealth()); if (JThrowable.pending !== null) return;
    }
    

    isDamaged(): bool {
        if (JThrowable.pending !== null) return false;
        if (this.getHealth() != this.getMaxHealth()) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    damage(ahealth: i32): void {
        if (JThrowable.pending !== null) return;
        if (ahealth < 0) {
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
            stringBuffer!.append("******* Trying to heal when damaging. Damage: "); if (JThrowable.pending !== null) return;
            stringBuffer!.appendint(ahealth); if (JThrowable.pending !== null) return;
            stringBuffer!.append(jnp<CommonSeps | null>(CommonSeps.getInstance()).SPACE); if (JThrowable.pending !== null) return;
            stringBuffer!.append(this.toString()); if (JThrowable.pending !== null) return;
            ForcedLogUtil.log(JObject.jtoString(stringBuffer), this); if (JThrowable.pending !== null) return;
            return;
        } if (JThrowable.pending !== null) return;
        let health: i32 = this.getHealth() - ahealth; if (JThrowable.pending !== null) return;
        this.setHealth(health); if (JThrowable.pending !== null) return;
    }
    

    isAlive(): bool {
        if (JThrowable.pending !== null) return false;
        if (this.getHealth() <= 0) { if (JThrowable.pending !== null) return false;
            return false;
        } else { if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    getMaxHealth(): i32 {
        return this.maxHealth;
    }
    

    setMaxHealth(maxHealth: i32): void {
        if (JThrowable.pending !== null) return;
        this.maxHealth = maxHealth;
    }
    

    setHealth(health: i32): void {
        if (JThrowable.pending !== null) return;
        if (health > this.getMaxHealth()) { if (JThrowable.pending !== null) return;
            { const jt = this.getMaxHealth(); if (JThrowable.pending !== null) return; this.health = jt; }; if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return; if (health < 0) {
            this.health = 0;
        } else {
            this.health = health;
        } } if (JThrowable.pending !== null) return;
        if (this.healthListenerInterface != null) {
            this.healthListenerInterface!.onHealthChange(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getHealth(): i32 {
        return this.health;
    }
    

    addListener(healthGraphic: HealthListenerInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.healthListenerInterface = healthGraphic;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(Health.HEALTH_LABEL); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(this.health); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(Health.MAX_HEALTH_LABEL); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(this.maxHealth); if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

