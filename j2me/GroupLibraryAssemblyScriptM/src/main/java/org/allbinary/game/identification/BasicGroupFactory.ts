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
// package org.allbinary.game.identification
// import org.allbinary.logic.NullUtil

@global export class BasicGroupFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.identification.BasicGroupFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BasicGroupFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); BasicGroupFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BasicGroupFactory.jclinitDone = true;
        BasicGroupFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        BasicGroupFactory.jclinit();
        return BasicGroupFactory.jv_instance;
    }
    static set instance(value: Object | null) {
        BasicGroupFactory.jclinit();
        BasicGroupFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        BasicGroupFactory.jv_instance = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    NAME: string | null = null;
    NO_SUCH_GROUP: string | null = null;
    GOOD: Group | null = null;
    ENEMY: Group | null = null;
    ENEMY_ON_LEVEL: Group | null = null;
    NONE: Group | null = null;
    GOOD_ARRAY: StaticArray<Group | null> | null = null;
    ENEMY_ARRAY: StaticArray<Group | null> | null = null;
    ENEMY_ON_LEVEL_ARRAY: StaticArray<Group | null> | null = null;
    NONE_ARRAY: StaticArray<Group | null> | null = null;

    jfields_BasicGroupFactory(): void {
    this.NAME = "GROUP_NAME";
    this.NO_SUCH_GROUP = "No Such Group: ";
    this.GOOD = new Group().jinit_Group_2("Good Guys", (<i16>(0)));
    this.ENEMY = new Group().jinit_Group_2("Bad Guys", (<i16>(1)));
    this.ENEMY_ON_LEVEL = new Group().jinit_Group_2("Bad Guys on Level", (<i16>(2)));
    this.NONE = new Group().jinit_Group_2("Not On A Team", (<i16>(3)));
    this.GOOD_ARRAY = StaticArray.fromArray<Group | null>([this.GOOD]);
    this.ENEMY_ARRAY = StaticArray.fromArray<Group | null>([this.ENEMY]);
    this.ENEMY_ON_LEVEL_ARRAY = StaticArray.fromArray<Group | null>([this.ENEMY, this.ENEMY_ON_LEVEL]);
    this.NONE_ARRAY = StaticArray.fromArray<Group | null>([this.NONE]);
    }

    jinit_BasicGroupFactory_0(): BasicGroupFactory {
        super.jinit_JObject_0();
        this.jfields_BasicGroupFactory();
        return this;
    }
    

    static getInstance(): BasicGroupFactory | null {
        if (JThrowable.pending !== null) return null;
        if (BasicGroupFactory.instance == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new BasicGroupFactory().jinit_BasicGroupFactory_0(); if (JThrowable.pending !== null) return null; BasicGroupFactory.instance = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<BasicGroupFactory | null>(BasicGroupFactory.instance);
    }
}

