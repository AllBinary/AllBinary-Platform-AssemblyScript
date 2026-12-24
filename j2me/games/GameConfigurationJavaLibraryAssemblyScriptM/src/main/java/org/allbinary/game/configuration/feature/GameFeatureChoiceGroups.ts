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
// package org.allbinary.game.configuration.feature
// import org.allbinary.logic.StdUtil
// import org.allbinary.util.ABHashtable
// import org.allbinary.util.BasicArrayList

@global export class GameFeatureChoiceGroups extends JObject {

    jclassName(): string {
        return "org.allbinary.game.configuration.feature.GameFeatureChoiceGroups";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameFeatureChoiceGroups.jclinitDone) return;
        const jsaved = JThrowable.take(); GameFeatureChoiceGroups.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameFeatureChoiceGroups.jclinitDone = true;
        GameFeatureChoiceGroups.jclinit_gameFeatureChoiceGroupsExclusive(); if (JThrowable.pending !== null) return;
        GameFeatureChoiceGroups.jclinit_gameFeatureChoiceGroupsMultiple(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_gameFeatureChoiceGroupsExclusive: GameFeatureChoiceGroups | null = null;
    static get gameFeatureChoiceGroupsExclusive(): GameFeatureChoiceGroups | null {
        GameFeatureChoiceGroups.jclinit();
        return GameFeatureChoiceGroups.jv_gameFeatureChoiceGroupsExclusive;
    }
    static set gameFeatureChoiceGroupsExclusive(value: GameFeatureChoiceGroups | null) {
        GameFeatureChoiceGroups.jclinit();
        GameFeatureChoiceGroups.jv_gameFeatureChoiceGroupsExclusive = value;
    }
    static jclinit_gameFeatureChoiceGroupsExclusive(): void {
        GameFeatureChoiceGroups.jv_gameFeatureChoiceGroupsExclusive = new GameFeatureChoiceGroups().jinit_GameFeatureChoiceGroups_0();
    }
    @lazy static jv_gameFeatureChoiceGroupsMultiple: GameFeatureChoiceGroups | null = null;
    static get gameFeatureChoiceGroupsMultiple(): GameFeatureChoiceGroups | null {
        GameFeatureChoiceGroups.jclinit();
        return GameFeatureChoiceGroups.jv_gameFeatureChoiceGroupsMultiple;
    }
    static set gameFeatureChoiceGroupsMultiple(value: GameFeatureChoiceGroups | null) {
        GameFeatureChoiceGroups.jclinit();
        GameFeatureChoiceGroups.jv_gameFeatureChoiceGroupsMultiple = value;
    }
    static jclinit_gameFeatureChoiceGroupsMultiple(): void {
        GameFeatureChoiceGroups.jv_gameFeatureChoiceGroupsMultiple = new GameFeatureChoiceGroups().jinit_GameFeatureChoiceGroups_0();
    }
    hashtable: ABHashtable | null = null;

    jfields_GameFeatureChoiceGroups(): void {
    this.hashtable = jnp<StdUtil | null>(StdUtil.getInstance()).createHashtable();
    }
    

    jinit_GameFeatureChoiceGroups_0(): GameFeatureChoiceGroups {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_GameFeatureChoiceGroups();
        return this;
    }
    

    static getExclusiveInstance(): GameFeatureChoiceGroups | null {
        return GameFeatureChoiceGroups.gameFeatureChoiceGroupsExclusive;
    }
    

    static getMultipleInstance(): GameFeatureChoiceGroups | null {
        return GameFeatureChoiceGroups.gameFeatureChoiceGroupsMultiple;
    }
    

    get(): ABHashtable | null {
        return this.hashtable;
    }
    

    add(name: string | null, list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        this.hashtable!.put(name, list); if (JThrowable.pending !== null) return;
    }
}

