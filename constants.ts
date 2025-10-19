import { Language } from './types';

export const DEFAULT_CODE: Record<Language, string> = {
  [Language.PYTHON]: `def main():
    name = input("Enter your name: ")
    print(f"Hello, {name}!")

if __name__ == "__main__":
    main()
`,
  [Language.CPP]: `#include <iostream>
#include <string>

int main() {
    std::string name;
    std::cout << "Enter your name: ";
    std::getline(std::cin, name);
    std::cout << "Hello, " << name << "!" << std::endl;
    return 0;
}
`,
  [Language.CSHARP]: `using System;

class Program
{
    static void Main(string[] args)
    {
        Console.Write("Enter your name: ");
        string name = Console.ReadLine();
        Console.WriteLine($"Hello, {name}!");
    }
}
`,
};

export const FILE_NAMES: Record<Language, string> = {
  [Language.PYTHON]: 'main.py',
  [Language.CPP]: 'main.cpp',
  [Language.CSHARP]: 'Program.cs',
};
