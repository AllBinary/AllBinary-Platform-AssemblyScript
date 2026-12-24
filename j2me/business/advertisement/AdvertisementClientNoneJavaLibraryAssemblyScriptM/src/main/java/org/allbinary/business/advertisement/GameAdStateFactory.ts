// Generated Code Do Not Modify
// package org.allbinary.business.advertisement
// import org.allbinary.game.GameAdState
// import org.allbinary.logic.system.SoftwareInformation

@global export class GameAdStateFactory extends JObject implements GameAdStateFactoryInterface {

    jclassName(): string {
        return "org.allbinary.business.advertisement.GameAdStateFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameAdStateFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); GameAdStateFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameAdStateFactory.jclinitDone = true;
        GameAdStateFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GameAdStateFactory | null = null;
    static get instance(): GameAdStateFactory | null {
        GameAdStateFactory.jclinit();
        return GameAdStateFactory.jv_instance;
    }
    static set instance(value: GameAdStateFactory | null) {
        GameAdStateFactory.jclinit();
        GameAdStateFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        GameAdStateFactory.jv_instance = new GameAdStateFactory().jinit_GameAdStateFactory_0();
    }
    gameAdStateArray: StaticArray<GameAdState | null> | null = null;
    gameAdState: GameAdState | null = null;

    jfields_GameAdStateFactory(): void {
    this.gameAdStateArray = StaticArray.fromArray<GameAdState | null>([new GameAdState().jinit_GameAdState_1(new AppNameLicensingAdConfiguration().jinit_AppNameLicensingAdConfiguration_0())]);
    this.gameAdState = JArrays.get(this.gameAdStateArray, 0);
    }

    jinit_GameAdStateFactory_0(): GameAdStateFactory {
        super.jinit_JObject_0();
        this.jfields_GameAdStateFactory();
        return this;
    }
    

    static getInstance(): GameAdStateFactory | null {
        return GameAdStateFactory.instance;
    }
    

    getCurrentInstance(): GameAdState | null {
        return this.gameAdState;
    }
    

    getInstanceForApp(softwareInformation: SoftwareInformation | null): GameAdStateBase | null {
        if (JThrowable.pending !== null) return null;
        { const jt = JArrays.get(this.gameAdStateArray, 0); if (JThrowable.pending !== null) return null; this.gameAdState = jt; }; if (JThrowable.pending !== null) return null;
        return JArrays.get(this.gameAdStateArray, 0);
    }
    

    isEnabled(): bool {
        return false;
    }
}

