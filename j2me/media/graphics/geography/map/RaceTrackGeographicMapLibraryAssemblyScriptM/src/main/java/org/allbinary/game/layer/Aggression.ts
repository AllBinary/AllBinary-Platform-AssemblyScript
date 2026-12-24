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

@global export class Aggression extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.Aggression";
    }
    ram: JInteger | null = null;
    projectile: JInteger | null = null;
    drops: JInteger | null = null;

    jfields_Aggression(): void {
    this.ram = jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(0);
    this.projectile = jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(0);
    this.drops = jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(0);
    }
    

    jinit_Aggression_3(ram: JInteger | null, projectile: JInteger | null, drops: JInteger | null): Aggression {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_Aggression();
        this.setRam(ram); if (JThrowable.pending !== null) return this;
        this.setProjectile(projectile); if (JThrowable.pending !== null) return this;
        this.setDrops(drops); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getRam(): JInteger | null {
        return this.ram;
    }
    

    setRam(ram: JInteger | null): void {
        if (JThrowable.pending !== null) return;
        this.ram = ram;
    }
    

    getProjectile(): JInteger | null {
        return this.projectile;
    }
    

    setProjectile(projectile: JInteger | null): void {
        if (JThrowable.pending !== null) return;
        this.projectile = projectile;
    }
    

    getDrops(): JInteger | null {
        return this.drops;
    }
    

    setDrops(drops: JInteger | null): void {
        if (JThrowable.pending !== null) return;
        this.drops = drops;
    }
}

