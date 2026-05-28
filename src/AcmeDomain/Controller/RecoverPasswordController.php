<?php

declare(strict_types=1);

namespace App\AcmeDomain\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class RecoverPasswordController extends AbstractController
{
    #[Route('/recover-password', name: 'recover_password', methods: ['GET'])]
    public function index(): Response
    {
        return $this->render('AcmeDomain/recover-password/index.html.twig');
    }
}

