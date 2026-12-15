// ========================================
// ABSTRACT CLASS - USER
// ========================================

export abstract class User {

    // Properties
    public userId: number;
    protected name: string;
    private email: string;

    // Constructor
    constructor(userId: number, name: string, email: string) {

        this.userId = userId;
        this.name = name;
        this.email = email;

    }

    // Abstract Method
    abstract displayRole(): void;

    // Concrete Method
    login(): void {

        console.log(this.name + " logged in successfully!");

    }

    // Public method to access private email
    getEmail(): string {

        return this.email;

    }

}