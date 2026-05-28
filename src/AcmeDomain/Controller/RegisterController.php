<?php

declare(strict_types=1);

namespace App\AcmeDomain\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class RegisterController extends AbstractController
{
    #[Route('/register', name: 'register', methods: ['GET'])]
    public function index(): Response
    {
        return $this->render('AcmeDomain/register/index.html.twig');
    }
}

